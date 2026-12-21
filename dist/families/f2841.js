import {createElement} from "react";
import {LinearHalloweenSkull} from "../icons/LinearHalloweenSkull.js";
const styles={linear:LinearHalloweenSkull};
function Skull({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Skull};
