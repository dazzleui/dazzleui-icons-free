const {createElement}=require("react");
const {LinearHalloweenKnifeKitchen}=require("../icons/LinearHalloweenKnifeKitchen.cjs");
const styles={linear:LinearHalloweenKnifeKitchen};
function KnifeKitchen({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.KnifeKitchen=KnifeKitchen;
