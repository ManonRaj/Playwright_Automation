/*
Assignment: 1 Create a Lead
1. Navigate to the url http://leaftaps.com/opentaps/control/main
2. Enter the username as ‘Demosalesmanager’
3. Enter the password as ‘crmsfa’
4. Click the Login button
5. Click CRM/SFA
6. Click Leads
7. Click Create Lead
8. Fill the Company Name
9. Fill the First Name
10. Fill the Last Name
11. Fill the Salutation
12. Fill the Title
13. Fill the Annual Revenue
14. Fill the Department
15. Fill the Phone number
16. Click Create Lead button
17. Verify the company name, first name, last name and the status
18. Get the page title */

import test, { expect } from "@playwright/test"

const url = "http://leaftaps.com/opentaps/control/main"
const username = "Demosalesmanager"
const password = "crmsfa"
test("Create Lead", async ({ page }) => {
    await page.goto(url)
    await page.fill("#username", username)
    await page.fill("#password", password)
    await page.click(".decorativeSubmit")
    await page.click("text=                 CRM/SFA               ")
    //Create lead
    await page.click("//a[text()='Create Lead']")
    await page.fill("(//input[@name='companyName'])[2]", "Cognizant Technology Solutions")
    await page.locator("(//input[@name='firstName'])").last().fill("Manon Raj")
    // await page.fill(firstName,"Manon Raj")
    await page.locator("(//input[@name='lastName'])").last().fill("Subramaniyan")
    await page.fill("(//input[@name='personalTitle'])", "Mr.")
    await page.fill("(//input[@name='generalProfTitle'])", "Playwright Manon")
    await page.fill("(//input[@name='annualRevenue'])", "10,00,000")
    await page.fill("(//input[@name='departmentName'])", "Information Technology - Automation Testing")
    await page.locator("(//input[@name='primaryPhoneNumber'])").last().fill("8072011899")
    await page.click("(//input[@value='Create Lead'])")
    let page_Title = await page.title()
    console.log("The page title is: " + page_Title)

    let CompanyName_Locator = page.locator("//span[@id='viewLead_companyName_sp']")
    let CompanyName = "Cognizant Technology Solutions"
    let FirstName_Locator = page.locator("//span[@id='viewLead_firstName_sp']")
    let FirstName = "Manon Raj"
    let LastName_Locator = page.locator("//span[@id='viewLead_lastName_sp']")
    let LastName = "Subramaniyan"
    let Status_Locator = page.locator("//span[@id='viewLead_statusId_sp']")
    let Status = "Assigned"

    //let Company_Assertion = await expect.soft(CompanyName_Locator).toContainText(CompanyName)
    console.log(CompanyName + " is Present: " + await expect.soft(CompanyName_Locator).toContainText(CompanyName))
    //console.log("Company Name is: " + CompanyName_Locator.getAttribute)
    console.log(FirstName + " is present: " + await expect.soft(FirstName_Locator).toContainText(FirstName))
    console.log("First Name is: " + FirstName)
    console.log(LastName + " is Present: " + await expect.soft(LastName_Locator).toContainText(LastName))
    console.log("Last Name is: " + LastName)
    console.log(Status + " is Present: " + await expect.soft(Status_Locator).toContainText(Status))
    console.log("Status is: " + Status)

})

test("Edit Lead", async ({ page }) => {
    await page.goto(url)
    await page.fill("#username", username)
    await page.fill("#password", password)
    await page.click(".decorativeSubmit")
    await page.click("text=                 CRM/SFA               ")
    //Edit lead
    await page.click("//a[text()='Leads']")
    await page.click("//a[text()='Find Leads']")
    await page.locator("//input[@name='firstName']").last().fill("Manon Raj")
    //await page.click(editLead_firstName)
    await page.click("//button[text()='Find Leads']")
    //click first row of the data
    await page.click("(//table[@class='x-grid3-row-table'])[1]/tbody/tr[1]/td[1]/div/a")
    //Click Edit button
    await page.click("//a[text()='Edit']")
    await page.locator("//input[@name='companyName']").last().clear()
    await page.waitForTimeout(3000)
    await page.locator("//input[@name='companyName']").last().fill("CTS")
    await page.locator("#updateLeadForm_annualRevenue").clear()
    await page.waitForTimeout(3000)
    await page.locator("#updateLeadForm_annualRevenue").fill("5,00,000")
    await page.locator("#updateLeadForm_departmentName").clear()
    await page.waitForTimeout(3000)
    await page.locator("#updateLeadForm_departmentName").fill("Automation Testing")
    await page.waitForTimeout(3000)
    await page.fill("#updateLeadForm_description", "I am updating the lead details using playwright automation")
    await page.click("//input[@value='Update']")
    console.log("After editing the page title is: " + await page.title())
})

test.only("Create Salesforce Account",async({page})=>
{
    await page.goto("https://login.salesforce.com/")
    let SF_username = "dilipkumar.rajendran@testleaf.com"
    await page.getByLabel("username").fill(SF_username)
    let SF_Password = "TestLeaf@2025"
    await page.getByLabel("password").fill(SF_Password)
    await page.click("#Login")
    let SF_Title = await page.title()
    console.log("Salesforce Title is: " + SF_Title)
    await expect(page).toHaveTitle(SF_Title)
    let SF_URL = page.url()
    await expect(page).toHaveURL(SF_URL)
    await page.click(".slds-button slds-context-bar__button slds-icon-waffle_container slds-show")
    await page.getByText("View All").click()
})