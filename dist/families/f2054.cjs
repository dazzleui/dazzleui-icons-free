const {createElement}=require("react");
const {LinearBusinessTableTree}=require("../icons/LinearBusinessTableTree.cjs");
const styles={linear:LinearBusinessTableTree};
function TableTree({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.TableTree=TableTree;
