import React from 'react'
import FadeIn from 'react-fade-in';
import Footer from "../Components/Footer";
import { Row, Container, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import img from "../assets/logo_min.png";
import { faculty_members, members, alumini, value, sponsors } from "../data"
import _ from 'lodash';

_.mixin({
  sortWith: function (arr, customFn) {
    return _.map(arr).sort(customFn)
  }
});
function Lab() {

  return (
    <>
      <FadeIn>
        <div className="container pub-page-main">
          {/* <Container>
      <Row>
        <Col xs={6} md={4}>
        <motion.img src={img} alt="risha_lab"
            // className="img-thumbnail"
            style={{height:"128px"}}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            />
        </Col>
      </Row>
      </Container> */}
          <hr />
          <h2 className="blog-post-title">Lab Members</h2>
          <hr />

          <p style={{ margin: "0px" }}><b>Hover to discover</b></p>
          {/* <p> There is always one moment in childhood when the door opens and lets the future in ~ Graham Greene</p> */}
          <p>Ignite your passion and chase your dreams! We do it in the <b>#RishaFamily</b>!</p>
          <hr />

          {/* Faculty Members  */}
          <h4>Faculty</h4>

          <div className="container">
            <div className="img-grid lab-member">
              {faculty_members
                .filter(f => f.value === 0 || f.value === 1)
                .sort((a, b) => a.value - b.value)
                .map((member) => (
                  <figure className="figure" key={member.key}>
                    <Link
                      to={{
                        pathname: `/info/${member.key}`,
                        state: { modal: true }
                      }}
                    >
                      <div className="img-wrap hover-switch">
                        <motion.img
                          className="rounded"
                          src={"/images/team/" + member.key + ".jpg"}
                          alt="thumb"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.8 }}
                          onError={(e) => e.target.src = '/images/team/default.jpg'}
                        />
                        <motion.img
                          className="rounded"
                          src={"/images/team/b_" + member.key + ".jpg"}
                          alt="thumb"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.8 }}
                          onError={(e) => e.target.src = '/images/team/default.jpg'}
                        />
                      </div>
                    </Link>

                    <figcaption className="figure-caption text-center">
                      <p>
                        <Link
                          to={{
                            pathname: `/info/${member.key}`,
                            state: { modal: true }
                          }}
                        >
                          {member.title}
                        </Link>
                        <br />
                        {member.designation ?? value[member.value]}
                      </p>
                    </figcaption>
                  </figure>
                ))}
            </div>
          </div>
          
          <h4>Current Students</h4>
          <div className="container">
            <div className="img-grid lab-member">
              {members.filter(x => x.pub == 'yes').map((member) => (
                <figure className="figure">
                  <Link
                    to={{
                      pathname: `/info/${member.key}`,
                      state: { modal: true }
                    }}
                  >
                    <div className="img-wrap hover-switch">
                      {/* <img className="rounded" src={require("/images/team/"+member.key+".jpg").default} alt="thumb" style={{width:"100%",height:"auto"}}/> */}

                      <motion.img
                        className="rounded"
                        src={"/images/team/" + member.key + ".jpg"} alt="thumb" initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8 }}
                        onError={ (e) => e.target.src = '/images/team/default.jpg' }
                      />
                      <motion.img
                        className="rounded"
                        src={"/images/team/b_" + member.key + ".jpg"} alt="thumb" initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8 }}
                        onError={ (e) => e.target.src = '/images/team/default.jpg' }
                      />
                    </div>
                  </Link>
                  <figcaption className="figure-caption text-center">
                    <p>
                      <Link
                        to={{
                          pathname: `/info/${member.key}`,
                          state: { modal: true }
                        }}
                      >
                        {member.title}
                      </Link>
                      <br />
                      {member.email.match(/\d+/) ? `${value[member.value].split(" ")[0]} 20${member.email.match(/\d+/)}` : value[member.value]}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
          <hr />
          <h5>Alumni</h5>
          {Object.entries(_.groupBy(alumini, 'value'))
            .sort((a, b) => a[0].localeCompare(b[0]))
            .map(([key, values]) => (
              <React.Fragment key={key}>
                <h6 style={{ textAlign: "left", fontWeight: "bold" }}>{value[key]}s</h6>
                <div className="img-grid lab-member">
                  {_.sortWith(values, (a, b) =>
                    Number((b.email.match(/\d+/) || [0])[0]) -
                    Number((a.email.match(/\d+/) || [0])[0])
                  ).map((member) => (
                    <figure className="figure" key={member.key}>
                      <Link
                        to={{
                          pathname: `/info/${member.key}`,
                          state: { modal: true }
                        }}
                      >
                        <div className="img-wrap hover-switch">
                          <motion.img
                            className="rounded"
                            src={"/images/team/" + member.key + ".jpg"}
                            alt={member.title}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.8 }}
                            onError={(e) => e.target.src = '/images/team/default.jpg'}
                          />
                          <motion.img
                            className="rounded"
                            src={"/images/team/b_" + member.key + ".jpg"}
                            alt={member.title}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.8 }}
                            onError={(e) => e.target.src = '/images/team/default.jpg'}
                          />
                        </div>
                      </Link>
                      <figcaption className="figure-caption text-center">
                        <p>
                          <Link
                            to={{
                              pathname: `/info/${member.key}`,
                              state: { modal: true }
                            }}
                          >
                            {member.title}
                          </Link>
                          <br />
                          {[
                            value[member.value].split(" ")[0],
                            member.email.match(/\d+/) && `20${member.email.match(/\d+/)[0]}`,
                            member.desc
                          ].filter(Boolean).join(" ")}
                        </p>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </React.Fragment>
            ))}
          <hr />
          {/* <h5>Collaborator / Sponsors</h5>
        <div className="card-group">
        {sponsors.map((sponsor) => (
          <div className="card m-2 px-3">
            <div className="d-flex align-items-center" style={{height:"150px"}}>
            <a href={sponsor.redirect} target="_blank">
            <img className="card-img my-auto" src={require(`../assets/sponsors/${sponsor.src}`).default} alt={sponsor.title} />
            </a> 
            </div>
          </div>
        ))}
        </div> */}

        </div>
      </FadeIn>
      <Footer />
    </>
  );
}

export default Lab;
