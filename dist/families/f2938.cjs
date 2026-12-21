const {createElement}=require("react");
const {LinearMapsSquareParkingSlash}=require("../icons/LinearMapsSquareParkingSlash.cjs");
const styles={linear:LinearMapsSquareParkingSlash};
function SquareParkingSlash({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SquareParkingSlash=SquareParkingSlash;
