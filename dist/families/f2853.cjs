const {createElement}=require("react");
const {LinearHolidaysCandyCane}=require("../icons/LinearHolidaysCandyCane.cjs");
const styles={linear:LinearHolidaysCandyCane};
function CandyCane({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CandyCane=CandyCane;
