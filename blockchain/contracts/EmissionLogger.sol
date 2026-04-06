// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract EmissionLogger {

    struct Emission {
        string modelId;
        uint256 emissions;
        uint256 timestamp;
    }

    Emission[] public emissions;

    function logEmission(
        string memory _modelId,
        uint256 _emissions
    ) public {
        emissions.push(Emission(_modelId, _emissions, block.timestamp));
    }

    function getEmission(uint256 index) public view returns (
        string memory,
        uint256,
        uint256
    ) {
        Emission memory e = emissions[index];
        return (e.modelId, e.emissions, e.timestamp);
    }

    function getTotalLogs() public view returns (uint256) {
        return emissions.length;
    }
}