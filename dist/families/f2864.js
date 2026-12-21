import {createElement} from "react";
import {LinearHolidaysMenorahAlt} from "../icons/LinearHolidaysMenorahAlt.js";
const styles={linear:LinearHolidaysMenorahAlt};
function MenorahAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MenorahAlt};
