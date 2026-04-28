//import {test} from "playwright/test";
import { expect, test } from '../fixtures/authFixture';
//import {homePageClass} from '../Pages/homePage';
import{logoutSession} from '../pages/logout';
//import { test } from '@playwright/test';


test("Logout User", async({loggedInPage  })=>{
//const HomePage = new homePageClass(loggedInSession);
 await expect(loggedInPage).toHaveURL(/automationexercise/);
  await expect(loggedInPage.getByRole('link', { name: 'Logout' })).toBeVisible();
const Logout = new logoutSession(loggedInPage );
await Logout.logout();
await expect(loggedInPage.getByRole('link', { name: 'Signup / Login' })).toBeVisible();

});
