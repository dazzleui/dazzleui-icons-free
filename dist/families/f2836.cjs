const {createElement}=require("react");
const {LinearHalloweenScarecrow}=require("../icons/LinearHalloweenScarecrow.cjs");
const styles={linear:LinearHalloweenScarecrow};
function Scarecrow({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Scarecrow=Scarecrow;
