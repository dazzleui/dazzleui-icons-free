import {createElement} from "react";
import {LinearSpinnersCrosshairSimple} from "../icons/LinearSpinnersCrosshairSimple.js";
const styles={linear:LinearSpinnersCrosshairSimple};
function CrosshairSimple({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CrosshairSimple};
