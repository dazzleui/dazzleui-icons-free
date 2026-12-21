import {createElement} from "react";
import {LinearHalloweenSkullAlt} from "../icons/LinearHalloweenSkullAlt.js";
const styles={linear:LinearHalloweenSkullAlt};
function SkullAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {SkullAlt};
