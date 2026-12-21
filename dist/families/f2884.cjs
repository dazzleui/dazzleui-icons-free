const {createElement}=require("react");
const {LinearHolidaysTreePlus}=require("../icons/LinearHolidaysTreePlus.cjs");
const styles={linear:LinearHolidaysTreePlus};
function TreePlus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.TreePlus=TreePlus;
