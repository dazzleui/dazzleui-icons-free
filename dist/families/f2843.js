import {createElement} from "react";
import {LinearHalloweenSpiderWidow} from "../icons/LinearHalloweenSpiderWidow.js";
const styles={linear:LinearHalloweenSpiderWidow};
function SpiderWidow({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {SpiderWidow};
