import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";

const creditLinkClass = "underline underline-offset-4";

export default async function NutritionDataSourcesPage() {
  if (!(await auth())?.user) redirect("/login");

  return <main className="mx-auto w-full max-w-2xl space-y-6 p-4 pb-24 sm:p-6">
    <div>
      <Link href="/nutrition/foods" className="text-sm text-muted-foreground underline underline-offset-4">Back to food database</Link>
      <h1 className="mt-3 text-3xl font-bold">Nutrition data sources</h1>
    </div>
    <section className="space-y-2 text-sm text-muted-foreground">
      <h2 className="text-lg font-semibold text-foreground">USDA FoodData Central</h2>
      <p>
        Generic and branded nutrition records may include data from the U.S. Department
        of Agriculture, Agricultural Research Service, {" "}
        <a href="https://fdc.nal.usda.gov/" className={creditLinkClass}>FoodData Central</a>.
        The data is available under the {" "}
        <a href="https://creativecommons.org/publicdomain/zero/1.0/" className={creditLinkClass}>CC0 1.0 Public Domain Dedication</a>.
      </p>
    </section>
    <section className="space-y-2 text-sm text-muted-foreground">
      <h2 className="text-lg font-semibold text-foreground">Fineli</h2>
      <p>
        Generic-food data may include the {" "}
        <a href="https://fineli.fi/fineli/en/avoin-data" target="_blank" rel="noreferrer" className={creditLinkClass}>Fineli Basic Package 2 dataset</a> {" "}
        from the Finnish Institute for Health and Welfare (THL), licensed under {" "}
        <a href="https://creativecommons.org/licenses/by/4.0/" className={creditLinkClass}>CC BY 4.0</a>.
        Calistheni maps nutrient names and units into its catalogue, presents nutrient
        values per 100 g, and indexes Finnish, Swedish, and English food names for
        search. Fineli and THL do not endorse Calistheni.
      </p>
    </section>
    <section className="space-y-2 text-sm text-muted-foreground">
      <h2 className="text-lg font-semibold text-foreground">Open Food Facts</h2>
      <p>
        Some packaged-food information comes from {" "}
        <a href="https://world.openfoodfacts.org/" className={creditLinkClass}>Open Food Facts</a>.
        The database is available under the {" "}
        <a href="https://opendatacommons.org/licenses/odbl/1-0/" className={creditLinkClass}>Open Database License (ODbL)</a>.
        Individual database contents are available under the {" "}
        <a href="https://opendatacommons.org/licenses/dbcl/1-0/" className={creditLinkClass}>Database Contents License (DbCL)</a>.
      </p>
      <p>
        Open Food Facts product photos are available under {" "}
        <a href="https://creativecommons.org/licenses/by-sa/3.0/" className={creditLinkClass}>CC BY-SA 3.0</a>.
        Artwork shown on packaging may have separate rights. See the {" "}
        <a href="https://openfoodfacts.github.io/documentation/docs/Product-Opener/api/tutorials/license-be-on-the-legal-side/" className={creditLinkClass}>Open Food Facts licensing guide</a>.
        Check product packaging when accuracy is important, especially for allergens and ingredients.
      </p>
    </section>
    <p className="text-xs text-muted-foreground">Food records retain their original source internally for imports, revisions, freshness checks, and audit history.</p>
  </main>;
}
