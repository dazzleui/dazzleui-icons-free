const {createElement}=require("react");
const {LinearBuildingsToiletsPortable}=require("../icons/LinearBuildingsToiletsPortable.cjs");
const styles={linear:LinearBuildingsToiletsPortable};
function ToiletsPortable({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ToiletsPortable=ToiletsPortable;
