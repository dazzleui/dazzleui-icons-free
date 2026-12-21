const {createElement}=require("react");
const {LinearAutomotiveVan}=require("../icons/LinearAutomotiveVan.cjs");
const styles={linear:LinearAutomotiveVan};
function Van({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Van=Van;
