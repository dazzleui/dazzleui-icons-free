const {createElement}=require("react");
const {LinearBuildingsWarehouse}=require("../icons/LinearBuildingsWarehouse.cjs");
const styles={linear:LinearBuildingsWarehouse};
function Warehouse({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Warehouse=Warehouse;
