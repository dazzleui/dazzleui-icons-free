const {createElement}=require("react");
const {LinearBuildingsWarehouseFull}=require("../icons/LinearBuildingsWarehouseFull.cjs");
const styles={linear:LinearBuildingsWarehouseFull};
function WarehouseFull({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.WarehouseFull=WarehouseFull;
