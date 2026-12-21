const {createElement}=require("react");
const {LinearBuildingsRollerCoaster}=require("../icons/LinearBuildingsRollerCoaster.cjs");
const styles={linear:LinearBuildingsRollerCoaster};
function RollerCoaster({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.RollerCoaster=RollerCoaster;
