import {createElement} from "react";
import {LinearSpinnersCertificateCheck} from "../icons/LinearSpinnersCertificateCheck.js";
const styles={linear:LinearSpinnersCertificateCheck};
function CertificateCheck({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CertificateCheck};
