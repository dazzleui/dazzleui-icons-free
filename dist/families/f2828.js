import {createElement} from "react";
import {LinearHalloweenHatWizardAlt} from "../icons/LinearHalloweenHatWizardAlt.js";
const styles={linear:LinearHalloweenHatWizardAlt};
function HatWizardAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {HatWizardAlt};
