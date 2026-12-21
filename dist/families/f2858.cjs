const {createElement}=require("react");
const {LinearHolidaysCookieMan}=require("../icons/LinearHolidaysCookieMan.cjs");
const styles={linear:LinearHolidaysCookieMan};
function CookieMan({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CookieMan=CookieMan;
