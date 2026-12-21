import {createElement} from "react";
import {LinearHalloweenSkullAlt1} from "../icons/LinearHalloweenSkullAlt1.js";
const styles={linear:LinearHalloweenSkullAlt1};
function SkullAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {SkullAlt1};
