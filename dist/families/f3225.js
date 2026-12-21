import {createElement} from "react";
import {LinearSpinnersCrosshair} from "../icons/LinearSpinnersCrosshair.js";
const styles={linear:LinearSpinnersCrosshair};
function Crosshair({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Crosshair};
