const {createElement}=require("react");
const {LinearBuildingsContainerStorage}=require("../icons/LinearBuildingsContainerStorage.cjs");
const styles={linear:LinearBuildingsContainerStorage};
function ContainerStorage({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ContainerStorage=ContainerStorage;
