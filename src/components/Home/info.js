import React from "react"
import { Link } from "gatsby"
import Title from "../Globals/Title"

const Info = () => {
  return (
    <section className="py-5">
      <div className="container">
        <Title title="our story" />
        <div className="row">
          <div className="col-10 col-sm-8 mx-auto text-center">
            <p className="lead text-muted mb-5">
              DrinkMe started as a kitchen-table alchemy experiment: what if
              every cup of tea came with a little bit of magic? We hand-blend
              loose-leaf black, green and pu-erh teas with fruit, flowers and
              spice, and give each one a potion of its own. Some recharge you on
              a grey morning, some calm a busy evening, and a few are just there
              to make you smile.
            </p>
            <Link to="/about">
              <button className="btn text--uppercase btn-yellow">
                our story
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Info
