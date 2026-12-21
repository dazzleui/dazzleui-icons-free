import {createElement} from "react";
import {LinearEcommerceMobileSignal} from "../icons/LinearEcommerceMobileSignal.js";
const styles={linear:LinearEcommerceMobileSignal};
function MobileSignal({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MobileSignal};
