const {createElement}=require("react");
const {LinearBuildingsHouseLock}=require("../icons/LinearBuildingsHouseLock.cjs");
const styles={linear:LinearBuildingsHouseLock};
function HouseLock({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.HouseLock=HouseLock;
