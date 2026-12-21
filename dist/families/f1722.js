import {createElement} from "react";
import {LinearAlertEngineWarning} from "../icons/LinearAlertEngineWarning.js";
const styles={linear:LinearAlertEngineWarning};
function EngineWarning({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {EngineWarning};
