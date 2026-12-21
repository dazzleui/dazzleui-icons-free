const {createElement}=require("react");
const {LinearMapsLocationCheck}=require("../icons/LinearMapsLocationCheck.cjs");
const styles={linear:LinearMapsLocationCheck};
function LocationCheck({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.LocationCheck=LocationCheck;
