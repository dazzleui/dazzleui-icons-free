const {createElement}=require("react");
const {LinearHolidaysSantaGlove}=require("../icons/LinearHolidaysSantaGlove.cjs");
const styles={linear:LinearHolidaysSantaGlove};
function SantaGlove({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SantaGlove=SantaGlove;
