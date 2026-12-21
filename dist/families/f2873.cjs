const {createElement}=require("react");
const {LinearHolidaysSantaHat}=require("../icons/LinearHolidaysSantaHat.cjs");
const styles={linear:LinearHolidaysSantaHat};
function SantaHat({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SantaHat=SantaHat;
