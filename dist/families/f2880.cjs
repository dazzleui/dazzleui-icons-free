const {createElement}=require("react");
const {LinearHolidaysTeddyBear}=require("../icons/LinearHolidaysTeddyBear.cjs");
const styles={linear:LinearHolidaysTeddyBear};
function TeddyBear({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.TeddyBear=TeddyBear;
