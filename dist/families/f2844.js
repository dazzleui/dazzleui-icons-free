import {createElement} from "react";
import {LinearHalloweenSpider} from "../icons/LinearHalloweenSpider.js";
const styles={linear:LinearHalloweenSpider};
function Spider({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Spider};
