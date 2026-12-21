const {createElement}=require("react");
const {LinearHolidaysChristmasBag}=require("../icons/LinearHolidaysChristmasBag.cjs");
const styles={linear:LinearHolidaysChristmasBag};
function ChristmasBag({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ChristmasBag=ChristmasBag;
