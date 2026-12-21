import {createElement} from "react";
import {LinearHalloweenScythe} from "../icons/LinearHalloweenScythe.js";
const styles={linear:LinearHalloweenScythe};
function Scythe({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Scythe};
