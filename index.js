const { Client } = require("discord.js-selfbot-v13");
const fs = require('fs');

function printProgressBar(current, total, barLength = 10, color = "green", valid = 0, verified = 0) {
    const percent = total ? Math.floor((current / total) * 100) : 0;
    const filledLength = total ? Math.floor(barLength * current / total) : 0;
    const emptyLength = barLength - filledLength;
    let bar;
    if (color === "green") {
        bar = "🟩".repeat(filledLength) + "⬜".repeat(emptyLength);
    } else if (color === "blue") {
        bar = "🟦".repeat(filledLength) + "⬜".repeat(emptyLength);
    } else {
        bar = "⬛".repeat(filledLength) + "⬜".repeat(emptyLength);
    }
    process.stdout.write(`\r${bar} (%${percent}) | Checklenen: ${current}/${total} | Aktif: ${valid} | Mail Doğrulanmış: ${verified}`);
}

class TokenChecker {
    constructor() {
        this.validTokens = new Set();
        this.invalidTokens = new Set();
        this.verifiedTokens = new Set();
        this.detailedInfo = [];
        this.processedCount = 0;
        this.totalTokens = 0;
        this.verifiedCount = 0;
        this.existingTokens = new Set();
        this.checkedUserIds = new Set();
        this.lastProgress = 0;

        if (!fs.existsSync('output')) {
            fs.mkdirSync('output');
        }
        if (!fs.existsSync('data')) {
            fs.mkdirSync('data');
        }
    }

    loadExistingTokens() {
        try {
            if (fs.existsSync('output/fixtoken.txt')) {
                const existingTokens = fs.readFileSync('output/fixtoken.txt', 'utf8').split('\n');
                existingTokens.forEach(token => {
                    if (token.trim()) {
                        this.existingTokens.add(token.trim());
                    }
                });
            }
        } catch (error) { }
    }

    getAccountAge(createdAt) {
        const now = new Date();
        const diffTime = Math.abs(now - createdAt);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays;
    }

    getNitroStatus(premiumType) {
        const types = {
            0: "Yok",
            1: "Nitro Classic",
            2: "Nitro",
            3: "Nitro Basic"
        };
        return types[premiumType] || "Bilinmiyor";
    }

    getBadges(flags) {
        if (!flags) return "Yok";
        const badgeList = flags.toArray();
        if (badgeList.length === 0) return "Yok";

        const badgeMap = {
            'DISCORD_EMPLOYEE': 'Discord Çalışanı',
            'PARTNERED_SERVER_OWNER': 'Partner',
            'HYPESQUAD_EVENTS': 'HypeSquad Events',
            'BUGHUNTER_LEVEL_1': 'Bug Hunter Lvl 1',
            'HOUSE_BRAVERY': 'Bravery',
            'HOUSE_BRILLIANCE': 'Brilliance',
            'HOUSE_BALANCE': 'Balance',
            'EARLY_SUPPORTER': 'Erken Destekçi',
            'TEAM_USER': 'Takım Üyesi',
            'BUGHUNTER_LEVEL_2': 'Bug Hunter Lvl 2',
            'VERIFIED_DEVELOPER': 'Onaylı Geliştirici',
            'CERTIFIED_MODERATOR': 'Sertifikalı Moderatör',
            'BOT_HTTP_INTERACTIONS': 'Bot HTTP',
            'ACTIVE_DEVELOPER': 'Aktif Geliştirici'
        };

        return badgeList.map(flag => badgeMap[flag] || flag).join(', ');
    }

    async checkToken(token) {
        if (!token || token.trim() === '') {
            this.processedCount++;
            this.updateProgress();
            return;
        }

        const clientOptions = {
            checkUpdate: false,
            autoRedeemNitro: false,
            patchVoice: false,
            ws: {
                properties: {
                    browser: "Discord Android"
                }
            }
        };

        const client = new Client(clientOptions);

        try {
            await client.login(token);
            const user = client.user;

            if (user) {
                if (this.checkedUserIds.has(user.id)) {
                    this.processedCount++;
                    this.updateProgress();
                    await client.destroy();
                    return;
                }
                this.checkedUserIds.add(user.id);

                this.validTokens.add(token);

                const age = this.getAccountAge(user.createdAt);
                const nitro = this.getNitroStatus(user.premiumType);
                const hasPhone = user.phone ? "Evet" : "Hayır";
                const isVerified = user.verified ? "Evet" : "Hayır";
                const badges = this.getBadges(user.flags);

                const info = {
                    token: token,
                    username: user.tag,
                    age: age,
                    emailVerified: isVerified,
                    phoneVerified: hasPhone,
                    nitro: nitro,
                    badges: badges
                };

                this.detailedInfo.push(info);

                if (user.verified) {
                    this.verifiedCount++;
                    this.verifiedTokens.add(token);
                    fs.appendFileSync('output/mail_onayli.txt', token + '\n');
                }

                const logLine = `[${user.tag}] | Yaş: ${age} Gün | Mail Onaylı: ${isVerified} | Telefon Onaylı: ${hasPhone} | Nitro: ${nitro} | Rozetler: ${badges} | Token: ${token}\n`;
                fs.appendFileSync('output/detayli_tokenlar.txt', logLine);

            } else {
                this.invalidTokens.add(token);
                fs.appendFileSync('output/gecersiz_tokenlar.txt', token + '\n');
            }
        } catch (error) {
            this.invalidTokens.add(token);
            fs.appendFileSync('output/gecersiz_tokenlar.txt', token + '\n');
        } finally {
            try {
                await client.destroy();
            } catch (e) { }
            this.processedCount++;
            this.updateProgress();
        }
    }

    updateProgress() {
        const currentProgress = Math.floor((this.processedCount / this.totalTokens) * 100);
        if (currentProgress !== this.lastProgress || this.processedCount === this.totalTokens) {
            printProgressBar(
                this.processedCount,
                this.totalTokens,
                10,
                "green",
                this.validTokens.size,
                this.verifiedCount
            );
            this.lastProgress = currentProgress;
        }
    }

    async processTokens() {
        this.loadExistingTokens();

        if (!fs.existsSync('data/token.txt')) {
            console.log('\nHATA: data/token.txt dosyası bulunamadı');
            console.log('Lütfen "data" klasörü içine "token.txt" dosyasını koyun.\n');
            return;
        }

        fs.writeFileSync('output/detayli_tokenlar.txt', `=== ${new Date().toLocaleString()} Token Check raporu ===\n\n`);
        fs.writeFileSync('output/gecersiz_tokenlar.txt', "");

        const content = fs.readFileSync('data/token.txt', 'utf8');
        const allTokens = content.split(/\r?\n/).map(t => t.trim()).filter(t => t !== '');
        const tokensToProcess = [...new Set(allTokens)];

        const duplicateCount = allTokens.length - tokensToProcess.length;
        this.totalTokens = tokensToProcess.length;

        console.log(`\nGiriş Dosyası: data/token.txt`);
        console.log(`Toplam ${allTokens.length} token bulundu.`);
        if (duplicateCount > 0) {
            console.log(`${duplicateCount} adet tekrarlanan token checklenmeyecek.`);
        }
        console.log(`${this.totalTokens} adet token checklenecek\n`);

        for (let i = 0; i < tokensToProcess.length; i += 3) {
            const tokenGroup = tokensToProcess.slice(i, i + 3);
            await Promise.all(tokenGroup.map(token => this.checkToken(token)));
            await new Promise(resolve => setTimeout(resolve, 1000));
        }

        const allValidTokens = [...new Set([...this.existingTokens, ...this.validTokens])];
        fs.writeFileSync('output/fixtoken.txt', allValidTokens.join('\n'));
        fs.writeFileSync('output/mail_onayli.txt', [...this.verifiedTokens].join('\n'));

        console.log('\n\n=== Check Tamamlandı ===');
        console.log(`Aktif: ${this.validTokens.size}`);
        console.log(`Mail Onaylı: ${this.verifiedCount}`);
        console.log(`Telefon Onaylı: ${this.detailedInfo.filter(i => i.phoneVerified === "Evet").length}`);
        console.log(`Nitrolu Tokenler: ${this.detailedInfo.filter(i => i.nitro !== "Yok").length}`);
        console.log(`Rozetli Tokenler: ${this.detailedInfo.filter(i => i.badges !== "Yok").length}`);
        console.log(`Geçersiz: ${this.invalidTokens.size}`);
        console.log(`📂 Sonuçlar output/'a kaydedildi.`);
        console.log('========================');
    }
}

const checker = new TokenChecker();
checker.processTokens().catch(console.error);