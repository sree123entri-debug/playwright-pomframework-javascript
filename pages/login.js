export class login {
  

constructor(page){
this.page=page;
this.loginlink="//a[text()='Login']";
this.username="input[name='username']";
this.password="//input[@name='password']";
this.submit="//vaadin-button[@part='vaadin-login-submit']";

}

async gotopage(){

    await this.page.goto("https://www.mockbank.io/")
}
async verifylogin(username,password){

    await this.page.locator(this.loginlink).click();
    await this.page.locator(this.username).fill(username);
    await this.page.locator(this.password).fill(password);
    await this.page.locator(this.submit).click();
    


}

}