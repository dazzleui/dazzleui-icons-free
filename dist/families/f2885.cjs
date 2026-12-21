const {createElement}=require("react");
const {LinearHolidaysWreath}=require("../icons/LinearHolidaysWreath.cjs");
const styles={linear:LinearHolidaysWreath};
function Wreath({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Wreath=Wreath;
