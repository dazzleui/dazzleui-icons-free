const {createElement}=require("react");
const {LinearHolidaysCookies}=require("../icons/LinearHolidaysCookies.cjs");
const styles={linear:LinearHolidaysCookies};
function Cookies({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Cookies=Cookies;
