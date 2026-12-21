const {createElement}=require("react");
const {LinearHalloweenTombstone}=require("../icons/LinearHalloweenTombstone.cjs");
const styles={linear:LinearHalloweenTombstone};
function Tombstone({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Tombstone=Tombstone;
