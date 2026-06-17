export class Homepage {

    constructor(page) {
        this.page = page;
        this.homelink = "//span[normalize-space()='Home']";
    
       this.customerlink = "//span[normalize-space()='Test Customers']";
    }

    async verifyhomepage() {
        await this.page.locator(this.homelink).click();
        await this.page.locator(this.testcustomerlink).click();
    }
}

