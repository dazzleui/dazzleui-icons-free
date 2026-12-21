import {createElement} from "react";
import {LinearHalloweenHatWizard} from "../icons/LinearHalloweenHatWizard.js";
const styles={linear:LinearHalloweenHatWizard};
function HatWizard({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {HatWizard};
