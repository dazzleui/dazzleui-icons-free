import {createElement} from "react";
import {LinearHalloweenJackOLantern} from "../icons/LinearHalloweenJackOLantern.js";
const styles={linear:LinearHalloweenJackOLantern};
function JackOLantern({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {JackOLantern};
