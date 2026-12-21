import {createElement} from "react";
import {LinearHalloweenPotion} from "../icons/LinearHalloweenPotion.js";
const styles={linear:LinearHalloweenPotion};
function Potion({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Potion};
