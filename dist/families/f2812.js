import {createElement} from "react";
import {LinearHalloweenCoffinCross} from "../icons/LinearHalloweenCoffinCross.js";
const styles={linear:LinearHalloweenCoffinCross};
function CoffinCross({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CoffinCross};
