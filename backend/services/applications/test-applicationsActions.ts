import {

    getApplicationsPerDormAnalytics,
    getApplications,
    updateApplicationStatus,
    getApplicationsByManager
} from "./applicationActions"

async function test() {
  try {

    console.log("\n==== GET ALL APPLICATIONS ====")

    const applications = await getApplications()

    console.log(applications)

    console.log("\n==== GET APPLICATIONS OF MANAGER 9f770b0e-67cf-4965-9045-dc6ee4b43f3b====")

    const applicationsByManager = await getApplicationsByManager("9f770b0e-67cf-4965-9045-dc6ee4b43f3b")

    console.log(applicationsByManager)

    console.log("\n==== APPROVE APPLICATION ====")

    await updateApplicationStatus("85bfa4bd-ef73-4f1e-8019-19335d4af60d", "ACCEPTED")
    
    console.log("\n==== GET MANAGER APPLICATIONS ====")

    const applications1 = await getApplications()

    console.log(applications1)

    const here = await getApplicationsPerDormAnalytics()

    console.log(here)

  } catch (error) {
    console.error("Test failed:", error)
  }
}

test()