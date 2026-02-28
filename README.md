# taleemi-marakiz-react-native

##### FOR INTERNAL TESTING AND PRODUCTION DEPLOYMENT (PLAYSTORE)

1. Checkout to dev branch and update using (git pull)
2. Checkout from dev to new release branch (e.g `dev` -> `release/v0.0.0`).
3. Make the following changes to the following files:

   1. `Build.gradle` (android/app):
      1. Increment versioncCode by one (e.g `14` to `15`)
      2. Change versionName (e.g `1.2.0`)
   2. Package.json:
      1. Change version (same as in `build.gradle`)

4. Build for dev environment using

```javascript
npm run build:android
```

5. Make sure you have the key to create signed `AAB`. Use

```javascript
npm run release:android
```

6. Go to Playstore Console and go to Internal Test -> Create New Release and upload the bundleRelease build
7. Add to Notes, a summary of the changes made in the release.
8. Save changes and release. This release will only be available to internal testers.
9. Download the app bundle from the Release Summary page and upload it to the Firebase console of the Taleemi Marakiz project
10. Add relevant internal testers.
11. Now from the internal tester’s account (on test devices), install/update the internal (beta) app from Playstore and apply necessary test cases.
12. Once satisfied, Go to Release Summary page on PlayStore Console and click on Promote Release -> Production
13. Now, the release will be available for the public. PlayStore may take time to deploy
