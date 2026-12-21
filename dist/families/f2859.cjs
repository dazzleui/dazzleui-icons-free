const {createElement}=require("react");
const {LinearHolidaysCookie}=require("../icons/LinearHolidaysCookie.cjs");
const styles={linear:LinearHolidaysCookie};
function Cookie({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Cookie=Cookie;
