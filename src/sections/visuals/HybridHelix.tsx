// The Hybrid Intelligence helix, for the manifesto page. Drawn after Douglas
// Engelbart's "Augmenting Human Intellect" (1962): the human system and the
// tool system co-evolve, and improvement compounds ("bootstrapping"). His ABC
// levels map to the bands: A runs the plant, B improves the work (kaizen), C
// improves how the work is improved. Paths are generated, not hand-drawn: to
// change the shape, regenerate rather than edit coordinates.
export function HybridHelix() {
  return (
    <figure className="flex flex-col gap-4">
      <svg viewBox="0 0 720 800" role="img" aria-labelledby="hi-title hi-desc" className="h-auto w-full">
      <title id="hi-title">The Hybrid Intelligence helix</title>
      <desc id="hi-desc">Two strands, people and machines, wind around each other and rise through three levels: running the plant, improving the work, and improving how the work is improved. Each rung is a record a person confirmed. The helix widens as it climbs, because each improvement makes the next one easier.</desc>
      <line x1="40" y1="503" x2="690" y2="503" stroke="#aebfd6" strokeWidth="1" strokeDasharray="4 6" />
      <line x1="40" y1="316" x2="690" y2="316" stroke="#aebfd6" strokeWidth="1" strokeDasharray="4 6" />
      <text x="470" y="590" fill="#2563eb" fontSize="13" fontFamily="Martian Mono, monospace" letterSpacing="1.5">LEVEL A</text>
      <text x="470" y="614" fill="#1e3a5f" fontSize="19" fontWeight="600">Run the plant</text>
      <text x="470" y="638" fill="#334155" fontSize="15">The daily work, done by people</text>
      <text x="470" y="402" fill="#2563eb" fontSize="13" fontFamily="Martian Mono, monospace" letterSpacing="1.5">LEVEL B</text>
      <text x="470" y="426" fill="#1e3a5f" fontSize="19" fontWeight="600">Improve the work</text>
      <text x="470" y="450" fill="#334155" fontSize="15">Kaizen: find the waste, fix it</text>
      <text x="470" y="215" fill="#2563eb" fontSize="13" fontFamily="Martian Mono, monospace" letterSpacing="1.5">LEVEL C</text>
      <text x="470" y="239" fill="#1e3a5f" fontSize="19" fontWeight="600">Improve how we improve</text>
      <text x="470" y="263" fill="#334155" fontSize="15">Each gain speeds up the next</text>
      <path d="M 299.7 645.7 L 299.7 643.3 L 299.3 641.0 L 298.5 638.7 L 297.4 636.3 L 295.9 634.0 L 294.0 631.7 L 291.8 629.3 L 289.3 627.0 L 286.5 624.7 L 283.3 622.3 L 279.8 620.0 L 276.1 617.7 L 272.1 615.3 L 268.0 613.0 L 263.6 610.7 L 259.1 608.3 L 254.4 606.0 L 249.6 603.7 L 244.8 601.3 L 240.0 599.0 L 235.1 596.7 L 230.3 594.3 L 225.6 592.0 L 221.0 589.7 L 216.5 587.3 L 212.3 585.0 L 208.2 582.7 L 204.4 580.3 L 200.9 578.0 L 197.7 575.7 L 194.9 573.3 L 192.4 571.0 L 190.3 568.7 L 188.6 566.3 L 187.4 564.0 L 186.6 561.7 L 186.2 559.3" fill="none" stroke="#d97706" strokeOpacity="0.3" strokeWidth="5" strokeLinecap="round" />
      <path d="M 329.5 473.0 L 329.2 470.7 L 328.4 468.3 L 327.0 466.0 L 325.0 463.7 L 322.4 461.3 L 319.3 459.0 L 315.6 456.7 L 311.4 454.3 L 306.8 452.0 L 301.6 449.7 L 296.0 447.3 L 290.1 445.0 L 283.7 442.7 L 277.1 440.3 L 270.1 438.0 L 263.0 435.7 L 255.7 433.3 L 248.3 431.0 L 240.8 428.7 L 233.3 426.3 L 225.8 424.0 L 218.5 421.7 L 211.3 419.3 L 204.3 417.0 L 197.6 414.7 L 191.2 412.3 L 185.1 410.0 L 179.5 407.7 L 174.3 405.3 L 169.6 403.0 L 165.5 400.7 L 162.0 398.3 L 159.0 396.0 L 156.7 393.7 L 155.1 391.3 L 154.1 389.0 L 153.8 386.7" fill="none" stroke="#d97706" strokeOpacity="0.3" strokeWidth="5" strokeLinecap="round" />
      <path d="M 363.6 300.3 L 362.9 298.0 L 361.5 295.7 L 359.2 293.3 L 356.1 291.0 L 352.2 288.7 L 347.5 286.3 L 342.1 284.0 L 335.9 281.7 L 329.1 279.3 L 321.6 277.0 L 313.6 274.7 L 305.0 272.3 L 296.0 270.0 L 286.5 267.7 L 276.7 265.3 L 266.7 263.0 L 256.4 260.7 L 246.0 258.3 L 235.5 256.0 L 225.1 253.7 L 214.8 251.3 L 204.6 249.0 L 194.7 246.7 L 185.1 244.3 L 175.9 242.0 L 167.2 239.7 L 159.0 237.3 L 151.5 235.0 L 144.5 232.7 L 138.3 230.3 L 132.9 228.0 L 128.3 225.7 L 124.5 223.3 L 121.6 221.0 L 119.6 218.7 L 118.6 216.3 L 118.5 214.0" fill="none" stroke="#d97706" strokeOpacity="0.3" strokeWidth="5" strokeLinecap="round" />
      <path d="M 400.0 130.0" fill="none" stroke="#d97706" strokeOpacity="0.3" strokeWidth="5" strokeLinecap="round" />
      <path d="M 250.0 690.0 L 246.2 687.7 L 242.5 685.3 L 238.7 683.0 L 235.0 680.7 L 231.3 678.3 L 227.8 676.0 L 224.3 673.7 L 221.0 671.3 L 217.8 669.0 L 214.9 666.7 L 212.1 664.3 L 209.6 662.0 L 207.4 659.7 L 205.4 657.3 L 203.7 655.0 L 202.4 652.7 L 201.3 650.3 L 200.6 648.0 L 200.3 645.7" fill="none" stroke="#2563eb" strokeOpacity="0.3" strokeWidth="5" strokeLinecap="round" />
      <path d="M 313.8 559.3 L 313.7 557.0 L 313.1 554.7 L 312.1 552.3 L 310.5 550.0 L 308.6 547.7 L 306.1 545.3 L 303.2 543.0 L 299.9 540.7 L 296.2 538.3 L 292.1 536.0 L 287.6 533.7 L 282.9 531.3 L 277.8 529.0 L 272.4 526.7 L 266.8 524.3 L 261.0 522.0 L 255.1 519.7 L 249.1 517.3 L 243.0 515.0 L 236.8 512.7 L 230.7 510.3 L 224.7 508.0 L 218.8 505.7 L 213.0 503.3 L 207.5 501.0 L 202.2 498.7 L 197.1 496.3 L 192.4 494.0 L 188.1 491.7 L 184.2 489.3 L 180.7 487.0 L 177.7 484.7 L 175.2 482.3 L 173.2 480.0 L 171.7 477.7 L 170.8 475.3 L 170.5 473.0" fill="none" stroke="#2563eb" strokeOpacity="0.3" strokeWidth="5" strokeLinecap="round" />
      <path d="M 346.2 386.7 L 345.7 384.3 L 344.6 382.0 L 342.8 379.7 L 340.3 377.3 L 337.0 375.0 L 333.2 372.7 L 328.6 370.3 L 323.5 368.0 L 317.8 365.7 L 311.5 363.3 L 304.7 361.0 L 297.5 358.7 L 289.8 356.3 L 281.8 354.0 L 273.5 351.7 L 264.9 349.3 L 256.1 347.0 L 247.3 344.7 L 238.3 342.3 L 229.4 340.0 L 220.5 337.7 L 211.8 335.3 L 203.2 333.0 L 195.0 330.7 L 187.0 328.3 L 179.5 326.0 L 172.4 323.7 L 165.8 321.3 L 159.7 319.0 L 154.3 316.7 L 149.5 314.3 L 145.4 312.0 L 142.1 309.7 L 139.5 307.3 L 137.7 305.0 L 136.6 302.7 L 136.4 300.3" fill="none" stroke="#2563eb" strokeOpacity="0.3" strokeWidth="5" strokeLinecap="round" />
      <path d="M 381.5 214.0 L 380.7 211.7 L 378.8 209.3 L 376.1 207.0 L 372.3 204.7 L 367.7 202.3 L 362.2 200.0 L 355.8 197.7 L 348.6 195.3 L 340.6 193.0 L 331.9 190.7 L 322.6 188.3 L 312.6 186.0 L 302.1 183.7 L 291.2 181.3 L 279.9 179.0 L 268.3 176.7 L 256.4 174.3 L 244.5 172.0 L 232.5 169.7 L 220.5 167.3 L 208.7 165.0 L 197.0 162.7 L 185.7 160.3 L 174.8 158.0 L 164.3 155.7 L 154.4 153.3 L 145.2 151.0 L 136.6 148.7 L 128.8 146.3 L 121.8 144.0 L 115.7 141.7 L 110.5 139.3 L 106.3 137.0 L 103.2 134.7 L 101.0 132.3 L 100.0 130.0" fill="none" stroke="#2563eb" strokeOpacity="0.3" strokeWidth="5" strokeLinecap="round" />
      <line x1="290.4" y1="662.0" x2="209.6" y2="662.0" stroke="#aebfd6" strokeWidth="1.5" />
      <circle cx="250.0" cy="662.0" r="4.5" fill="#1e3a5f" />
      <line x1="295.9" y1="634.0" x2="204.1" y2="634.0" stroke="#aebfd6" strokeWidth="1.5" />
      <circle cx="250.0" cy="634.0" r="4.5" fill="#1e3a5f" />
      <line x1="254.4" y1="606.0" x2="245.6" y2="606.0" stroke="#aebfd6" strokeWidth="1.5" />
      <circle cx="250.0" cy="606.0" r="4.5" fill="#1e3a5f" />
      <line x1="200.9" y1="578.0" x2="299.1" y2="578.0" stroke="#aebfd6" strokeWidth="1.5" />
      <circle cx="250.0" cy="578.0" r="4.5" fill="#1e3a5f" />
      <line x1="189.5" y1="550.0" x2="310.5" y2="550.0" stroke="#aebfd6" strokeWidth="1.5" />
      <circle cx="250.0" cy="550.0" r="4.5" fill="#1e3a5f" />
      <line x1="239.0" y1="522.0" x2="261.0" y2="522.0" stroke="#aebfd6" strokeWidth="1.5" />
      <circle cx="250.0" cy="522.0" r="4.5" fill="#1e3a5f" />
      <line x1="307.6" y1="494.0" x2="192.4" y2="494.0" stroke="#aebfd6" strokeWidth="1.5" />
      <circle cx="250.0" cy="494.0" r="4.5" fill="#1e3a5f" />
      <line x1="327.0" y1="466.0" x2="173.0" y2="466.0" stroke="#aebfd6" strokeWidth="1.5" />
      <circle cx="250.0" cy="466.0" r="4.5" fill="#1e3a5f" />
      <line x1="270.1" y1="438.0" x2="229.9" y2="438.0" stroke="#aebfd6" strokeWidth="1.5" />
      <circle cx="250.0" cy="438.0" r="4.5" fill="#1e3a5f" />
      <line x1="185.1" y1="410.0" x2="314.9" y2="410.0" stroke="#aebfd6" strokeWidth="1.5" />
      <circle cx="250.0" cy="410.0" r="4.5" fill="#1e3a5f" />
      <line x1="155.4" y1="382.0" x2="344.6" y2="382.0" stroke="#aebfd6" strokeWidth="1.5" />
      <circle cx="250.0" cy="382.0" r="4.5" fill="#1e3a5f" />
      <line x1="218.2" y1="354.0" x2="281.8" y2="354.0" stroke="#aebfd6" strokeWidth="1.5" />
      <circle cx="250.0" cy="354.0" r="4.5" fill="#1e3a5f" />
      <line x1="320.5" y1="326.0" x2="179.5" y2="326.0" stroke="#aebfd6" strokeWidth="1.5" />
      <circle cx="250.0" cy="326.0" r="4.5" fill="#1e3a5f" />
      <line x1="362.9" y1="298.0" x2="137.1" y2="298.0" stroke="#aebfd6" strokeWidth="1.5" />
      <circle cx="250.0" cy="298.0" r="4.5" fill="#1e3a5f" />
      <line x1="296.0" y1="270.0" x2="204.0" y2="270.0" stroke="#aebfd6" strokeWidth="1.5" />
      <circle cx="250.0" cy="270.0" r="4.5" fill="#1e3a5f" />
      <line x1="175.9" y1="242.0" x2="324.1" y2="242.0" stroke="#aebfd6" strokeWidth="1.5" />
      <circle cx="250.0" cy="242.0" r="4.5" fill="#1e3a5f" />
      <line x1="118.5" y1="214.0" x2="381.5" y2="214.0" stroke="#aebfd6" strokeWidth="1.5" />
      <circle cx="250.0" cy="214.0" r="4.5" fill="#1e3a5f" />
      <line x1="187.4" y1="186.0" x2="312.6" y2="186.0" stroke="#aebfd6" strokeWidth="1.5" />
      <circle cx="250.0" cy="186.0" r="4.5" fill="#1e3a5f" />
      <line x1="325.2" y1="158.0" x2="174.8" y2="158.0" stroke="#aebfd6" strokeWidth="1.5" />
      <circle cx="250.0" cy="158.0" r="4.5" fill="#1e3a5f" />
      <path d="M 250.0 690.0 L 253.8 687.7 L 257.5 685.3 L 261.3 683.0 L 265.0 680.7 L 268.7 678.3 L 272.2 676.0 L 275.7 673.7 L 279.0 671.3 L 282.2 669.0 L 285.1 666.7 L 287.9 664.3 L 290.4 662.0 L 292.6 659.7 L 294.6 657.3 L 296.3 655.0 L 297.6 652.7 L 298.7 650.3 L 299.4 648.0 L 299.7 645.7" fill="none" stroke="#d97706" strokeWidth="6" strokeLinecap="round" />
      <path d="M 186.2 559.3 L 186.3 557.0 L 186.9 554.7 L 187.9 552.3 L 189.5 550.0 L 191.4 547.7 L 193.9 545.3 L 196.8 543.0 L 200.1 540.7 L 203.8 538.3 L 207.9 536.0 L 212.4 533.7 L 217.1 531.3 L 222.2 529.0 L 227.6 526.7 L 233.2 524.3 L 239.0 522.0 L 244.9 519.7 L 250.9 517.3 L 257.0 515.0 L 263.2 512.7 L 269.3 510.3 L 275.3 508.0 L 281.2 505.7 L 287.0 503.3 L 292.5 501.0 L 297.8 498.7 L 302.9 496.3 L 307.6 494.0 L 311.9 491.7 L 315.8 489.3 L 319.3 487.0 L 322.3 484.7 L 324.8 482.3 L 326.8 480.0 L 328.3 477.7 L 329.2 475.3 L 329.5 473.0" fill="none" stroke="#d97706" strokeWidth="6" strokeLinecap="round" />
      <path d="M 153.8 386.7 L 154.3 384.3 L 155.4 382.0 L 157.2 379.7 L 159.7 377.3 L 163.0 375.0 L 166.8 372.7 L 171.4 370.3 L 176.5 368.0 L 182.2 365.7 L 188.5 363.3 L 195.3 361.0 L 202.5 358.7 L 210.2 356.3 L 218.2 354.0 L 226.5 351.7 L 235.1 349.3 L 243.9 347.0 L 252.7 344.7 L 261.7 342.3 L 270.6 340.0 L 279.5 337.7 L 288.2 335.3 L 296.8 333.0 L 305.0 330.7 L 313.0 328.3 L 320.5 326.0 L 327.6 323.7 L 334.2 321.3 L 340.3 319.0 L 345.7 316.7 L 350.5 314.3 L 354.6 312.0 L 357.9 309.7 L 360.5 307.3 L 362.3 305.0 L 363.4 302.7 L 363.6 300.3" fill="none" stroke="#d97706" strokeWidth="6" strokeLinecap="round" />
      <path d="M 118.5 214.0 L 119.3 211.7 L 121.2 209.3 L 123.9 207.0 L 127.7 204.7 L 132.3 202.3 L 137.8 200.0 L 144.2 197.7 L 151.4 195.3 L 159.4 193.0 L 168.1 190.7 L 177.4 188.3 L 187.4 186.0 L 197.9 183.7 L 208.8 181.3 L 220.1 179.0 L 231.7 176.7 L 243.6 174.3 L 255.5 172.0 L 267.5 169.7 L 279.5 167.3 L 291.3 165.0 L 303.0 162.7 L 314.3 160.3 L 325.2 158.0 L 335.7 155.7 L 345.6 153.3 L 354.8 151.0 L 363.4 148.7 L 371.2 146.3 L 378.2 144.0 L 384.3 141.7 L 389.5 139.3 L 393.7 137.0 L 396.8 134.7 L 399.0 132.3 L 400.0 130.0" fill="none" stroke="#d97706" strokeWidth="6" strokeLinecap="round" />
      <path d="M 200.3 645.7 L 200.3 643.3 L 200.7 641.0 L 201.5 638.7 L 202.6 636.3 L 204.1 634.0 L 206.0 631.7 L 208.2 629.3 L 210.7 627.0 L 213.5 624.7 L 216.7 622.3 L 220.2 620.0 L 223.9 617.7 L 227.9 615.3 L 232.0 613.0 L 236.4 610.7 L 240.9 608.3 L 245.6 606.0 L 250.4 603.7 L 255.2 601.3 L 260.0 599.0 L 264.9 596.7 L 269.7 594.3 L 274.4 592.0 L 279.0 589.7 L 283.5 587.3 L 287.7 585.0 L 291.8 582.7 L 295.6 580.3 L 299.1 578.0 L 302.3 575.7 L 305.1 573.3 L 307.6 571.0 L 309.7 568.7 L 311.4 566.3 L 312.6 564.0 L 313.4 561.7 L 313.8 559.3" fill="none" stroke="#2563eb" strokeWidth="6" strokeLinecap="round" />
      <path d="M 170.5 473.0 L 170.8 470.7 L 171.6 468.3 L 173.0 466.0 L 175.0 463.7 L 177.6 461.3 L 180.7 459.0 L 184.4 456.7 L 188.6 454.3 L 193.2 452.0 L 198.4 449.7 L 204.0 447.3 L 209.9 445.0 L 216.3 442.7 L 222.9 440.3 L 229.9 438.0 L 237.0 435.7 L 244.3 433.3 L 251.7 431.0 L 259.2 428.7 L 266.7 426.3 L 274.2 424.0 L 281.5 421.7 L 288.7 419.3 L 295.7 417.0 L 302.4 414.7 L 308.8 412.3 L 314.9 410.0 L 320.5 407.7 L 325.7 405.3 L 330.4 403.0 L 334.5 400.7 L 338.0 398.3 L 341.0 396.0 L 343.3 393.7 L 344.9 391.3 L 345.9 389.0 L 346.2 386.7" fill="none" stroke="#2563eb" strokeWidth="6" strokeLinecap="round" />
      <path d="M 136.4 300.3 L 137.1 298.0 L 138.5 295.7 L 140.8 293.3 L 143.9 291.0 L 147.8 288.7 L 152.5 286.3 L 157.9 284.0 L 164.1 281.7 L 170.9 279.3 L 178.4 277.0 L 186.4 274.7 L 195.0 272.3 L 204.0 270.0 L 213.5 267.7 L 223.3 265.3 L 233.3 263.0 L 243.6 260.7 L 254.0 258.3 L 264.5 256.0 L 274.9 253.7 L 285.2 251.3 L 295.4 249.0 L 305.3 246.7 L 314.9 244.3 L 324.1 242.0 L 332.8 239.7 L 341.0 237.3 L 348.5 235.0 L 355.5 232.7 L 361.7 230.3 L 367.1 228.0 L 371.7 225.7 L 375.5 223.3 L 378.4 221.0 L 380.4 218.7 L 381.4 216.3 L 381.5 214.0" fill="none" stroke="#2563eb" strokeWidth="6" strokeLinecap="round" />
      <path d="M 100.0 130.0" fill="none" stroke="#2563eb" strokeWidth="6" strokeLinecap="round" />
      <line x1="250" y1="118" x2="250" y2="72" stroke="#1e3a5f" strokeWidth="1.5" />
      <path d="M 243 80 L 250 70 L 257 80" fill="none" stroke="#1e3a5f" strokeWidth="1.5" />
      <text x="250" y="52" textAnchor="middle" fill="#1e3a5f" fontSize="22" fontWeight="600">Hybrid Intelligence</text>
      <line x1="40" y1="725" x2="68" y2="725" stroke="#d97706" strokeWidth="6" strokeLinecap="round" />
      <text x="80" y="730" fill="#334155" fontSize="15">People: know the plant, judge, decide</text>
      <line x1="40" y1="749" x2="68" y2="749" stroke="#2563eb" strokeWidth="6" strokeLinecap="round" />
      <text x="80" y="754" fill="#334155" fontSize="15">Machines: measure, remember, connect</text>
      <circle cx="54" cy="773" r="5" fill="#1e3a5f" />
      <text x="80" y="778" fill="#334155" fontSize="15">A record a person confirmed, with its source</text>
      </svg>
      <figcaption className="text-sm text-charcoal/75 leading-relaxed">
        After Douglas Engelbart, Augmenting Human Intellect (1962): people and their tools improve
        together, and each improvement makes the next one easier. Every rung is a record a person
        confirmed, so the plant keeps what it learns and the next shift starts from a higher point.
      </figcaption>
    </figure>
  )
}
