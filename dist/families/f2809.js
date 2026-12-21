import {createElement} from "react";
import {LinearHalloweenCauldron} from "../icons/LinearHalloweenCauldron.js";
const styles={linear:LinearHalloweenCauldron};
function Cauldron({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Cauldron};
