const {createElement}=require("react");
const {LinearBusinessThumbtack}=require("../icons/LinearBusinessThumbtack.cjs");
const styles={linear:LinearBusinessThumbtack};
function Thumbtack({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Thumbtack=Thumbtack;
