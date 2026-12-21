import {createElement} from "react";
import {LinearHalloweenCoffinOpen} from "../icons/LinearHalloweenCoffinOpen.js";
const styles={linear:LinearHalloweenCoffinOpen};
function CoffinOpen({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CoffinOpen};
