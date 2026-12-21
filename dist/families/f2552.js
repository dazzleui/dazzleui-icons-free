import {createElement} from "react";
import {LinearEducationCompassDrafting} from "../icons/LinearEducationCompassDrafting.js";
const styles={linear:LinearEducationCompassDrafting};
function CompassDrafting({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CompassDrafting};
