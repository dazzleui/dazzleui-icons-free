const {createElement}=require("react");
const {LinearHolidaysStocking}=require("../icons/LinearHolidaysStocking.cjs");
const styles={linear:LinearHolidaysStocking};
function Stocking({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Stocking=Stocking;
