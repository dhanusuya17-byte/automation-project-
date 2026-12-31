class HomePage {
    constructor(page) {
        this.page = page;
        this.searchBox = page.locator('#filter_keyword');
        this.searchButton = page.locator('.button-in-search');
        this.searchHeading = page.getByRole('heading', { level: 1, name: /Search/i });
    }
    async open() {
        await this.page.goto('https://automationteststore.com/', {
            waitUntil: 'domcontentloaded'
        });
    }
    async searchFor(product) {
        if (!(await this.searchBox.isVisible())) {
            await this.page.goto(
                `https://automationteststore.com/index.php?rt=product/search&keyword=${encodeURIComponent(product)}&category_id=0`,
                { waitUntil: 'domcontentloaded' }
            );
            await this.searchHeading.waitFor();
            return;
        }
        await this.searchBox.fill(product);
        await Promise.all([
            this.page.waitForURL(/rt=product\/search/, {
                waitUntil: 'domcontentloaded'
            }),
            this.searchButton.click()
        ]);
        await this.searchHeading.waitFor();
    }
    async expectSearchUrl() {
        await this.page.waitForURL(/rt=product\/search/);}}
module.exports = { HomePage };