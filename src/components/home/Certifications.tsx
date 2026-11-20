// CERTIFICATIONS: expanding panel gallery; auto-advances while in view, opens on hover/click/keys (main.js)
export default function Certifications() {
  return (
    <section data-dive="" className="certs" id="certifications" aria-labelledby="certsTitle">
      <div className="wrap">
        <div className="certs__head">
          <h2 id="certsTitle" data-split="">
            Certified Standards. Trusted Performance.
          </h2>
          <p className="certs__intro" data-lines="">
            Nereus Subsea is committed to maintaining high standards of quality, safety, and operational excellence. Our
            certifications and relevant industry approvals reflect our dedication to professional service delivery
            across underwater marine operations.
          </p>
        </div>
        <ol className="certs__panels" id="certsPanels">
          <li className="cpanel is-open">
            <button className="cpanel__tab" type="button" id="cpt-0" aria-controls="cpb-0" aria-expanded="true">
              <span className="cpanel__num">01</span>
              <img
                className="cpanel__mono"
                src="/assets/home/certifications/mono/dnv.png"
                alt=""
                width="300"
                height="215"
                loading="lazy"
                decoding="async"
              />
              <span className="cpanel__label">DNV</span>
            </button>
            <div className="cpanel__body" id="cpb-0" role="region" aria-labelledby="cpt-0">
              <div className="cpanel__plate">
                <img
                  src="/assets/home/certifications/dnv.webp"
                  alt="DNV logo"
                  width="300"
                  height="215"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="cpanel__text">
                <p className="cpanel__tag">Approved service supplier</p>
                <h3>DNV</h3>
                <p className="cpanel__full">Det Norske Veritas · Norway</p>
                <p className="cert__links">
                  <a
                    href="https://www.nereussubsea.com/assets/certificates/new-certificates/DNV_class_certificate_29-03-26.pdf"
                    target="_blank"
                    rel="noopener"
                    className="cert__pill"
                  >
                    Singapore<span className="sr-only">DNV certificate (PDF)</span>
                  </a>
                  <a
                    href="https://www.nereussubsea.com/assets/certificates/dnv_uae.pdf"
                    target="_blank"
                    rel="noopener"
                    className="cert__pill"
                  >
                    UAE<span className="sr-only">DNV certificate (PDF)</span>
                  </a>
                </p>
              </div>
            </div>
            <i className="cpanel__progress" aria-hidden="true" />
          </li>
          <li className="cpanel">
            <button className="cpanel__tab" type="button" id="cpt-1" aria-controls="cpb-1" aria-expanded="false">
              <span className="cpanel__num">02</span>
              <img
                className="cpanel__mono"
                src="/assets/home/certifications/mono/abs.png"
                alt=""
                width="300"
                height="215"
                loading="lazy"
                decoding="async"
              />
              <span className="cpanel__label">ABS</span>
            </button>
            <div className="cpanel__body" id="cpb-1" role="region" aria-labelledby="cpt-1" inert>
              <div className="cpanel__plate">
                <img
                  src="/assets/home/certifications/abs.webp"
                  alt="ABS logo"
                  width="300"
                  height="215"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="cpanel__text">
                <p className="cpanel__tag">Approved service supplier</p>
                <h3>ABS</h3>
                <p className="cpanel__full">American Bureau of Shipping · USA</p>
                <p className="cert__links">
                  <a
                    href="https://www.nereussubsea.com/assets/certificates/new-certificates/ABS_Certificate_Valid%20_60526.pdf"
                    target="_blank"
                    rel="noopener"
                    className="cert__pill"
                  >
                    Singapore<span className="sr-only">ABS certificate (PDF)</span>
                  </a>
                  <a
                    href="https://www.nereussubsea.com/assets/certificates/ABS-UAE.pdf"
                    target="_blank"
                    rel="noopener"
                    className="cert__pill"
                  >
                    UAE<span className="sr-only">ABS certificate (PDF)</span>
                  </a>
                </p>
              </div>
            </div>
            <i className="cpanel__progress" aria-hidden="true" />
          </li>
          <li className="cpanel">
            <button className="cpanel__tab" type="button" id="cpt-2" aria-controls="cpb-2" aria-expanded="false">
              <span className="cpanel__num">03</span>
              <img
                className="cpanel__mono"
                src="/assets/home/certifications/mono/lr.png"
                alt=""
                width="300"
                height="215"
                loading="lazy"
                decoding="async"
              />
              <span className="cpanel__label">Lloyd's Register</span>
            </button>
            <div className="cpanel__body" id="cpb-2" role="region" aria-labelledby="cpt-2" inert>
              <div className="cpanel__plate">
                <img
                  src="/assets/home/certifications/lr.webp"
                  alt="Lloyd's Register logo"
                  width="300"
                  height="215"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="cpanel__text">
                <p className="cpanel__tag">Approved service supplier</p>
                <h3>Lloyd's Register</h3>
                <p className="cpanel__full">Lloyd's Register · United Kingdom</p>
                <p className="cert__links">
                  <a
                    href="https://www.nereussubsea.com/assets/certificates/new-certificates/LR_Class_New_Certificate_30-3-26.pdf"
                    target="_blank"
                    rel="noopener"
                    className="cert__pill"
                  >
                    Singapore<span className="sr-only">Lloyd's Register certificate (PDF)</span>
                  </a>
                  <a
                    href="https://www.nereussubsea.com/assets/certificates/LR-UAE.pdf"
                    target="_blank"
                    rel="noopener"
                    className="cert__pill"
                  >
                    UAE<span className="sr-only">Lloyd's Register certificate (PDF)</span>
                  </a>
                </p>
              </div>
            </div>
            <i className="cpanel__progress" aria-hidden="true" />
          </li>
          <li className="cpanel">
            <button className="cpanel__tab" type="button" id="cpt-3" aria-controls="cpb-3" aria-expanded="false">
              <span className="cpanel__num">04</span>
              <img
                className="cpanel__mono"
                src="/assets/home/certifications/mono/bureau.png"
                alt=""
                width="300"
                height="215"
                loading="lazy"
                decoding="async"
              />
              <span className="cpanel__label">Bureau Veritas</span>
            </button>
            <div className="cpanel__body" id="cpb-3" role="region" aria-labelledby="cpt-3" inert>
              <div className="cpanel__plate">
                <img
                  src="/assets/home/certifications/bureau.webp"
                  alt="Bureau Veritas logo"
                  width="300"
                  height="215"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="cpanel__text">
                <p className="cpanel__tag">Approved service supplier</p>
                <h3>Bureau Veritas</h3>
                <p className="cpanel__full">Bureau Veritas · France</p>
                <p className="cert__links">
                  <a
                    href="https://www.nereussubsea.com/assets/certificates/new-certificates/BV_Attestation_Valid_01052026.pdf"
                    target="_blank"
                    rel="noopener"
                    className="cert__pill"
                  >
                    Singapore<span className="sr-only">Bureau Veritas certificate (PDF)</span>
                  </a>
                  <a
                    href="https://www.nereussubsea.com/assets/certificates/bureau-veritas_uae.pdf"
                    target="_blank"
                    rel="noopener"
                    className="cert__pill"
                  >
                    UAE<span className="sr-only">Bureau Veritas certificate (PDF)</span>
                  </a>
                </p>
              </div>
            </div>
            <i className="cpanel__progress" aria-hidden="true" />
          </li>
          <li className="cpanel">
            <button className="cpanel__tab" type="button" id="cpt-4" aria-controls="cpb-4" aria-expanded="false">
              <span className="cpanel__num">05</span>
              <img
                className="cpanel__mono"
                src="/assets/home/certifications/mono/rina.png"
                alt=""
                width="300"
                height="215"
                loading="lazy"
                decoding="async"
              />
              <span className="cpanel__label">RINA</span>
            </button>
            <div className="cpanel__body" id="cpb-4" role="region" aria-labelledby="cpt-4" inert>
              <div className="cpanel__plate">
                <img
                  src="/assets/home/certifications/rina.webp"
                  alt="RINA logo"
                  width="300"
                  height="215"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="cpanel__text">
                <p className="cpanel__tag">Approved service supplier</p>
                <h3>RINA</h3>
                <p className="cpanel__full">Registro Italiano Navale · Italy</p>
                <p className="cert__links">
                  <a
                    href="https://www.nereussubsea.com/assets/certificates/new-certificates/RINA_Certificate_Valid_16_Oct%20_026.pdf"
                    target="_blank"
                    rel="noopener"
                    className="cert__pill"
                  >
                    Singapore<span className="sr-only">RINA certificate (PDF)</span>
                  </a>
                  <a
                    href="https://www.nereussubsea.com/assets/certificates/RINA-UAE.pdf"
                    target="_blank"
                    rel="noopener"
                    className="cert__pill"
                  >
                    UAE<span className="sr-only">RINA certificate (PDF)</span>
                  </a>
                </p>
              </div>
            </div>
            <i className="cpanel__progress" aria-hidden="true" />
          </li>
          <li className="cpanel">
            <button className="cpanel__tab" type="button" id="cpt-5" aria-controls="cpb-5" aria-expanded="false">
              <span className="cpanel__num">06</span>
              <img
                className="cpanel__mono"
                src="/assets/home/certifications/mono/classnk.png"
                alt=""
                width="300"
                height="215"
                loading="lazy"
                decoding="async"
              />
              <span className="cpanel__label">ClassNK</span>
            </button>
            <div className="cpanel__body" id="cpb-5" role="region" aria-labelledby="cpt-5" inert>
              <div className="cpanel__plate">
                <img
                  src="/assets/home/certifications/classnk.webp"
                  alt="ClassNK logo"
                  width="300"
                  height="215"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="cpanel__text">
                <p className="cpanel__tag">Approved service supplier</p>
                <h3>ClassNK</h3>
                <p className="cpanel__full">Nippon Kaiji Kyokai · Japan</p>
                <p className="cert__links">
                  <a
                    href="https://www.nereussubsea.com/assets/certificates/new-certificates/NKK_Certificate_Valid10052025.pdf"
                    target="_blank"
                    rel="noopener"
                    className="cert__pill"
                  >
                    Singapore<span className="sr-only">ClassNK certificate (PDF)</span>
                  </a>
                  <a
                    href="https://www.nereussubsea.com/assets/certificates/new-certificates/NKK_Certificate_uae.pdf"
                    target="_blank"
                    rel="noopener"
                    className="cert__pill"
                  >
                    UAE<span className="sr-only">ClassNK certificate (PDF)</span>
                  </a>
                </p>
              </div>
            </div>
            <i className="cpanel__progress" aria-hidden="true" />
          </li>
          <li className="cpanel">
            <button className="cpanel__tab" type="button" id="cpt-6" aria-controls="cpb-6" aria-expanded="false">
              <span className="cpanel__num">07</span>
              <img
                className="cpanel__mono"
                src="/assets/home/certifications/mono/ccs.png"
                alt=""
                width="300"
                height="215"
                loading="lazy"
                decoding="async"
              />
              <span className="cpanel__label">CCS</span>
            </button>
            <div className="cpanel__body" id="cpb-6" role="region" aria-labelledby="cpt-6" inert>
              <div className="cpanel__plate">
                <img
                  src="/assets/home/certifications/ccs.webp"
                  alt="China Classification Society logo"
                  width="300"
                  height="215"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="cpanel__text">
                <p className="cpanel__tag">Approved service supplier</p>
                <h3>CCS</h3>
                <p className="cpanel__full">China Classification Society · China</p>
                <p className="cert__links">
                  <a
                    href="https://www.nereussubsea.com/assets/certificates/new-certificates/CCS_Certificate_Valid_9_June_2026.pdf"
                    target="_blank"
                    rel="noopener"
                    className="cert__pill"
                  >
                    Singapore<span className="sr-only">CCS certificate (PDF)</span>
                  </a>
                  <a
                    href="https://www.nereussubsea.com/assets/certificates/new-certificates/CCS_Certificate_uae.pdf"
                    target="_blank"
                    rel="noopener"
                    className="cert__pill"
                  >
                    UAE<span className="sr-only">CCS certificate (PDF)</span>
                  </a>
                </p>
              </div>
            </div>
            <i className="cpanel__progress" aria-hidden="true" />
          </li>
          <li className="cpanel">
            <button className="cpanel__tab" type="button" id="cpt-7" aria-controls="cpb-7" aria-expanded="false">
              <span className="cpanel__num">08</span>
              <img
                className="cpanel__mono"
                src="/assets/home/certifications/mono/irs.png"
                alt=""
                width="300"
                height="215"
                loading="lazy"
                decoding="async"
              />
              <span className="cpanel__label">IRS</span>
            </button>
            <div className="cpanel__body" id="cpb-7" role="region" aria-labelledby="cpt-7" inert>
              <div className="cpanel__plate">
                <img
                  src="/assets/home/certifications/irs.webp"
                  alt="Indian Register of Shipping logo"
                  width="300"
                  height="215"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="cpanel__text">
                <p className="cpanel__tag">Approved service supplier</p>
                <h3>IRS</h3>
                <p className="cpanel__full">Indian Register of Shipping · India</p>
                <p className="cert__links">
                  <a
                    href="https://www.nereussubsea.com/assets/certificates/new-certificates/IRS_Certificate_Valid.pdf"
                    target="_blank"
                    rel="noopener"
                    className="cert__pill"
                  >
                    Singapore<span className="sr-only">IRS certificate (PDF)</span>
                  </a>
                  <a
                    href="https://www.nereussubsea.com/assets/certificates/IRS-UAE.pdf"
                    target="_blank"
                    rel="noopener"
                    className="cert__pill"
                  >
                    UAE<span className="sr-only">IRS certificate (PDF)</span>
                  </a>
                </p>
              </div>
            </div>
            <i className="cpanel__progress" aria-hidden="true" />
          </li>
          <li className="cpanel">
            <button className="cpanel__tab" type="button" id="cpt-8" aria-controls="cpb-8" aria-expanded="false">
              <span className="cpanel__num">09</span>
              <img
                className="cpanel__mono"
                src="/assets/home/certifications/mono/kr.png"
                alt=""
                width="300"
                height="215"
                loading="lazy"
                decoding="async"
              />
              <span className="cpanel__label">KR</span>
            </button>
            <div className="cpanel__body" id="cpb-8" role="region" aria-labelledby="cpt-8" inert>
              <div className="cpanel__plate">
                <img
                  src="/assets/home/certifications/kr.webp"
                  alt="Korean Register logo"
                  width="300"
                  height="215"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="cpanel__text">
                <p className="cpanel__tag">Approved service supplier</p>
                <h3>KR</h3>
                <p className="cpanel__full">Korean Register · South Korea</p>
                <p className="cert__links">
                  <a
                    href="https://www.nereussubsea.com/assets/certificates/new-certificates/KR_Class_Exp_29082025.PDF"
                    target="_blank"
                    rel="noopener"
                    className="cert__pill"
                  >
                    Singapore<span className="sr-only">KR certificate (PDF)</span>
                  </a>
                  <a
                    href="https://www.nereussubsea.com/assets/certificates/KR-UAE.pdf"
                    target="_blank"
                    rel="noopener"
                    className="cert__pill"
                  >
                    UAE<span className="sr-only">KR certificate (PDF)</span>
                  </a>
                </p>
              </div>
            </div>
            <i className="cpanel__progress" aria-hidden="true" />
          </li>
        </ol>
      </div>
    </section>
  );
}
